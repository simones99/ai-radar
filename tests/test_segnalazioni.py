"""Il modulo di issue «Un numero non torna»: chiede la card, il numero visto e la fonte controllata, tutti obbligatori.

Che l'app lo apra e che le sue card siano quelle dell'app lo provano i test dell'app, in SourcesStatus.test.ts.
"""
from __future__ import annotations

from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
MODULO = yaml.safe_load((ROOT / ".github" / "ISSUE_TEMPLATE" / "un-numero-non-torna.yml").read_text(encoding="utf-8"))
CAMPI = {c["id"]: c for c in MODULO["body"] if "id" in c}


def test_chiede_card_numero_visto_e_fonte_controllata_tutti_obbligatori():
    assert MODULO["name"] == "Un numero non torna"
    assert {k: c["attributes"]["label"] for k, c in CAMPI.items()} == {
        "card": "Card", "numero": "Numero visto", "fonte": "Fonte controllata",
    }
    assert all(c["validations"]["required"] for c in CAMPI.values())


def test_ricorda_che_la_issue_e_pubblica():
    testo = " ".join(c["attributes"]["value"] for c in MODULO["body"] if c["type"] == "markdown")
    assert "La issue è pubblica: non scrivere dati personali." in testo
