const config = {
  address: "localhost",
  port: 8080,
  language: "en",
  locale: "en-US",
  logLevel: ["INFO", "LOG", "WARN", "ERROR", "DEBUG"],
  modules: [
    {
      module: "MMM-CustomElementTime",
      config: {
        locale: "en-US"
      }
    },
    {
      module: "helloworld",
      position: "middle_center",
      header: "Custom Element Time",
      config: {
        text: `
          <div class="xlarge light">
            <mm-time data-time-style="medium" refresh="1000"></mm-time>
          </div>
          <div class="medium dimmed">
            <mm-time data-date-style="full" refresh="60000"></mm-time>
          </div>
          <div class="small">
            New Year: <mm-time time="2030-01-01T00:00:00" relative refresh="60000"></mm-time>
          </div>
        `
      }
    }
  ]
};

module.exports = config;
