(function () {
  var KEY = 'apd_ledger';
  var list = document.getElementById('pay-ledger');
  var summary = document.getElementById('pay-ledger-summary');
  if (!list || !summary) return;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }

  function render() {
    var rows = load().filter(function (row) {
      return !/sk_(live|test)_|whsec_/.test(JSON.stringify(row || {}));
    });
    var charged = rows.filter(function (row) { return row.charged === true; }).length;
    var refused = rows.filter(function (row) {
      return row.event === 'local_dry_run_refused' || row.event === 'gpay_dry_run_refused' || (row.confirm === false && row.source === 'agent');
    }).length;
    var confirmed = rows.filter(function (row) { return row.confirm === true; }).length;
    var agent = rows.filter(function (row) { return row.source === 'agent'; }).length;
    var website = rows.filter(function (row) { return row.source !== 'agent'; }).length;
    var cents = rows.reduce(function (sum, row) {
      if (Number.isInteger(row.amount_cents)) return sum + row.amount_cents;
      if (row.amount_aud != null) return sum + Math.round(Number(row.amount_aud) * 100);
      return sum;
    }, 0);
    var aud = (cents / 100).toFixed(2);
    var last = rows.length ? (rows[rows.length - 1].event || 'unknown') : 'none';
    var banner = 'DRY-RUN MODE ACTIVE — LIVE CHARGES BLOCKED — charged forced to false — no Stripe charges possible. Awaiting GCP login + Stripe Dashboard identity verification. Agent orders require confirm=true. Ledger is local-only.';
    summary.textContent = banner + ' · ' + rows.length + ' local rows · agent ' + agent + ' · website ' + website + ' · confirmed ' + confirmed + ' · refused ' + refused + ' · charged ' + charged + ' · preview ' + aud + ' AUD · last: ' + last;
    list.textContent = rows.length ? JSON.stringify(rows.slice(-12), null, 2) : 'No local ledger rows yet. Dry-run mode active. Use the form above to record a preview row. No charges will ever be created from this page.';
  }

  window.apdRecordLedger = function (record) {
    var rows = load();
    var safe = Object.assign({ ts: new Date().toISOString(), charged: false, dry_run: true, live_charges: false }, record);
    safe.charged = false; // hard force
    safe.dry_run = true;
    safe.live_charges = false;
    rows.push(safe);
    localStorage.setItem(KEY, JSON.stringify(rows.slice(-50)));
    render();
  };

  document.addEventListener('apd-ledger-updated', render);

  var exportBtn = document.getElementById('pay-ledger-export');
  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var lines = load().map(function (row) {
        var safe = Object.assign({}, row, { charged: false, dry_run: true, live_charges: false });
        return JSON.stringify(safe);
      }).join('\n');
      var blob = new Blob([lines + (lines ? '\n' : '')], { type: 'application/x-ndjson' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'apd-pay-ledger-dry-run.jsonl';
      a.click();
    });
  }

  var clearBtn = document.getElementById('pay-ledger-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (confirm('Clear local dry-run ledger? This cannot be undone. No charges were ever made.')) {
        localStorage.removeItem(KEY);
        render();
      }
    });
  }

  render();
})();
