"""Offline release checks must never imply a live approval."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
import socket
import sys

import pytest

from cluetide import verification

ROOT = Path(__file__).resolve().parents[1]
HISTORY = ROOT / "evidence/complete-mainnet/acceptance-v3.zip"
LOCAL = ROOT / "fixtures/v2"
PROFILE = LOCAL / "deployment.json"
SAFE = LOCAL / "safe-acceptance-v3.zip"
EOA = LOCAL / "eoa-acceptance-v3.zip"


def invoke(monkeypatch, capsys, package, *options):
    def no_network(*_args, **_kwargs):
        pytest.fail("An offline review must not open a connection")

    monkeypatch.setattr(socket.socket, "connect", no_network)
    monkeypatch.setattr(sys, "argv", ["cluetide-release", "verify", str(package), *options])
    status = verification.main()
    output = capsys.readouterr()
    assert not output.err
    return status, json.loads(output.out)


@pytest.mark.parametrize("package", [HISTORY, EOA, SAFE])
def test_chain_requirement_is_separate_and_does_not_enable_network(
    package, monkeypatch, capsys
):
    options = [] if package == HISTORY else ["--deployment", str(PROFILE)]
    rc, ordinary = invoke(monkeypatch, capsys, package, *options)
    assert rc == 0 and ordinary["status"] == "verified"
    assert ordinary["checks"]["chain_authorization"] == "not_checked"
    assert ordinary["current_chain_verified"] is False
    assert ordinary["live_artifact_verified"] is False
    if package == SAFE:
        assert ordinary["checks"]["contract_signature"] == "requires_chain_state"
    rc, strict = invoke(monkeypatch, capsys, package, *options, "--require-chain")
    assert rc == 2 and strict["status"] == "incomplete"
    assert strict["required_check"] == "chain_authorization"
    assert strict["checks"] == ordinary["checks"]


def test_changed_bytes_remain_invalid_under_chain_requirement(monkeypatch, capsys):
    rc, output = invoke(
        monkeypatch, capsys, LOCAL / "tampered-acceptance.zip",
        "--deployment", str(PROFILE), "--require-chain",
    )
    assert rc == 1 and output == {"status": "invalid", "error": "Delivered artifact differs"}


@pytest.mark.parametrize("value", [b"null", b"[1]", b'"unexpected"', b"{}"])
def test_malformed_metadata_returns_json(value, tmp_path, monkeypatch, capsys):
    entries = verification.read_zip(EOA.read_bytes())
    entries["acceptance.json"] = value
    package = tmp_path / "malformed.zip"
    package.write_bytes(verification.pack(entries))
    rc, output = invoke(monkeypatch, capsys, package, "--deployment", str(PROFILE))
    assert rc == 1 and output["status"] == "invalid"
    assert output["error"] == "Invalid acceptance metadata"


def test_two_version_originals_match_the_historical_inventory():
    folder = ROOT / "data/demo/public-wallet-20261012"
    inventory = json.loads((folder / "manifest.json").read_bytes())["files"]
    assert len(inventory) == 8
    for entry in inventory:
        content = (folder / entry["path"]).read_bytes()
        assert len(content) == entry["bytes"]
        assert hashlib.sha256(content).hexdigest() == entry["sha256"], entry["path"]


@pytest.mark.parametrize(
    "state,contract,code",
    [
        (True, "not_applicable", 0),
        (True, "verified_at_recorded_block", 0),
        (True, "requires_chain_state", 2),
        (False, "not_applicable", 2),
    ],
)
def test_required_checks_are_explicit(monkeypatch, capsys, state, contract, code):
    def recorded_result(payload, *, deployment, online):
        assert payload == SAFE.read_bytes() and online is True
        return {
            "status": "verified",
            "current_chain_verified": state,
            "live_artifact_verified": False,
            "checks": {"chain_authorization": "verified", "contract_signature": contract},
        }

    monkeypatch.setattr(verification, "verify", recorded_result)
    rc, result = invoke(monkeypatch, capsys, SAFE, "--online", "--require-chain")
    assert rc == code
    assert result["live_artifact_verified"] is False
    assert result["status"] == ("verified" if code == 0 else "incomplete")


def test_missing_observation_time_is_json_failure(tmp_path, monkeypatch, capsys):
    entries = verification.read_zip(SAFE.read_bytes())
    metadata = json.loads(entries["acceptance.json"])
    metadata["observed_at"] = None
    entries["acceptance.json"] = json.dumps(metadata).encode()
    package = tmp_path / "time.zip"
    package.write_bytes(verification.pack(entries))
    rc, output = invoke(monkeypatch, capsys, package, "--deployment", str(PROFILE))
    assert rc == 1 and output["error"] == "Invalid observation time"
