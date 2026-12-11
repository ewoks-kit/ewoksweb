from pathlib import Path

from pwdlib import PasswordHash

RESOURCE_DIRECTORY = str(Path(__file__).resolve().parent)

# Credentials used by the Cypress tests of the authenticated setup
AUTH = {
    "enabled": True,
    "secret_key": "cypress-secret-with-at-least-32-bytes",
    "users": {"alice": PasswordHash.recommended().hash("wonderland")},
}
