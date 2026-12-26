.PHONY: serve export check

serve:
	python3 bridge.py

export:
	cd ../.. && python3 scripts/export_presenter.py

check:
	cd ../.. && python3 scripts/check_claims.py && python3 scripts/check_staleness.py && python3 -m unittest discover -s tests -v
