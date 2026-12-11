const query =
  "https://fhm6z54x.api.sanity.io/v2025-12-04/data/query/production?query=%7B%0A++%0A++%22annualPasses%22%3A+*%5B_type+%3D%3D+%22annualPasses%22%5D%7B...%2C%22_id%22%3Anull%2C%22_createdAt%22%3A+null%2C+%22_originalId%22%3A+null%2C+%22_system%22%3A+null%2C+%22_updatedAt%22%3A+null%2C+%22_rev%22%3A+null%7D%2C%0A++%0A%7D&perspective=published";

// same courseDetails doc the home page uses for the pool open/closed toggle
const poolStatusQuery =
  "https://fhm6z54x.api.sanity.io/v2025-07-31/data/query/production?query=" +
  encodeURIComponent('*[_type == "courseDetails"][0]{poolQuestion}') +
  "&perspective=published";

document.addEventListener("DOMContentLoaded", function () {
  //~ fetch data
  fetchData(query).then((data) => {
    const details = data.annualPasses[0];
    console.log(JSON.stringify(details, null, 2));
    dataInjector(details, "sanity");
  });

  //~ pool sign
  const poolHoursEl = document.querySelector(".pool-hours");
  const poolSign = poolHoursEl?.querySelector(".closed-sign");
  fetchData(poolStatusQuery).then((courseDetails) => {
    // only mark closed on a successful fetch where poolQuestion is false ("THE POOL IS CLOSED")
    if (courseDetails && !courseDetails.poolQuestion && poolHoursEl) {
      poolHoursEl.classList.add("closed");
      poolSign.style = "display: unset;";
    }
  });
});
