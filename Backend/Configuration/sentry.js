const sentry = require('@sentry/node');

sentry.init({
    dsn:process.env.DSN,
    tracesSampleRate: 1.0
});

module.exports = sentry;