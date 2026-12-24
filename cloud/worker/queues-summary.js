// Extension for dry-run queue summary. Require from dry-run-server if needed.
// Aggregates queue-related events. Never charges.
const { summarizeDir } = require('./ledger');
function queueSummary() {
  const s = summarizeDir();
  return {
    ok: true,
    dry_run: true,
    live_charges: false,
    charged: 0,
    queues: {
      processed: s.events?.queue_processed || 0,
      refused: s.events?.queue_refused || 0,
      process_batches: s.events?.queue_process || 0,
    },
    note: 'Dry-run queue summary. confirm=true gate enforced. No live charges.',
    summary: s,
  };
}
module.exports = { queueSummary };
