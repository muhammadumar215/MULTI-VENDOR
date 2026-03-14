const {createLogger,format,transports} = require("winston");

const logger = createLogger({
    level: "info", // minimum level
    format:format.combine(
        format.timestamp({format: "YYYY-MM-DD HH:mm:ss"}),
        format.errors({stack:true}), // stack true means which file and in which line
        format.json()
    ),
    transports:[
        // show log in terminal
        new transports.Console(),

        // store error only
        new transports.File({
            filename:"logs/error.logs",
            level: "error"
        }),

        // store all logs
        new transports.File({
            filename:"logs/combined.logs"
        })
    ]
});

module.exports = {logger};
/*
logger levels 
error
warn
info

Winston records application events and errors for auditing and debugging, while Sentry focuses
on real-time error tracking, stack traces, and request context. Winston tells us what happened, Sentry tells us where and why it happened.
*/