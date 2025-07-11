import SwaggerUI from "swagger-ui";

SwaggerUI({
  dom_id: "#swagger-ui",
  url: $("base").attr("href") + "specs/openapi.json",
});
