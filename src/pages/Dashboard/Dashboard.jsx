import { clsx } from "clsx";
import React, { useContext } from "react";
import Chart from "react-apexcharts";
import HOC from "../../components/layout/LoginLayout/HOC";
import { AuthContext } from "../../context/AuthContext";
import images from "../../lib/exportImages";

const barOptions = {
  chart: { type: "bar", toolbar: { show: false }, stacked: false },
  plotOptions: { bar: { columnWidth: "40%", borderRadius: 4 } },
  dataLabels: { enabled: false },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    labels: { style: { colors: "#9CA3AF" } },
  },
  yaxis: { labels: { style: { colors: "#9CA3AF" } } },
  grid: { borderColor: "#EDF2F7", strokeDashArray: 4 },
  tooltip: { theme: "light" },
  colors: ["#60A5FA", "#DBEAFE"],
};
const barSeries = [
  { name: "Actual", data: [18, 25, 22, 30, 17, 24] },
  { name: "Projection", data: [20, 27, 24, 32, 19, 26] },
];

const lineOptions = {
  chart: { type: "line", toolbar: { show: false }, zoom: { enabled: false } },
  stroke: { curve: "smooth", width: 3 },
  dataLabels: { enabled: false },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    labels: { style: { colors: "#9CA3AF" } },
  },
  yaxis: { labels: { style: { colors: "#9CA3AF" } } },
  grid: { borderColor: "#EDF2F7", strokeDashArray: 4 },
  tooltip: { theme: "light" },
  colors: ["#111827", "#93C5FD"],
};
const lineSeries = [
  { name: "Current Week", data: [12, 8, 10, 15, 20, 18] },
  { name: "Previous Week", data: [7, 15, 12, 10, 14, 22] },
];

const donutOptions = {
  chart: { type: "donut", toolbar: { show: false } },
  labels: ["Direct", "Affiliate", "Sponsored", "E-mail"],
  legend: { show: false },
  dataLabels: { enabled: false },
  colors: ["#111827", "#10B981", "#60A5FA", "#A78BFA"],
  plotOptions: {
    pie: { donut: { size: "70%", labels: { show: false } } },
  },
};
const donutSeries = [300.56, 135.18, 154.02, 48.96];

const topSellingData = [
  {
    id: 1,
    name: "ASOS Ridley High Waist",
    price: "$79.49",
    quantity: 82,
    amount: "$6,518.18",
  },
  {
    id: 2,
    name: "Marco Lightweight Shirt",
    price: "$128.50",
    quantity: 37,
    amount: "$4,754.50",
  },
  {
    id: 3,
    name: "Half Sleeve Shirt",
    price: "$39.99",
    quantity: 64,
    amount: "$2,559.36",
  },
  {
    id: 4,
    name: "Lightweight Jacket",
    price: "$20.00",
    quantity: 184,
    amount: "$3,680.00",
  },
  {
    id: 5,
    name: "Marco Shoes",
    price: "$79.49",
    quantity: 64,
    amount: "$1,965.81",
  },
];

const topSellingColumns = [
  { Header: "Name", accessor: "name", sortable: false },
  { Header: "Price", accessor: "price", sortable: false },
  { Header: "Quantity", accessor: "quantity", sortable: false },
  { Header: "Amount", accessor: "amount", sortable: false },
];

const Dashboard = () => {
  const { theme } = useContext(AuthContext);
  const dark = theme === "dark";
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <h2
        className={clsx(
          "text-lg md:text-xl font-semibold",
          dark ? "text-white" : "text-gray-800"
        )}
      >
        eCommerce
      </h2>

      <div className={clsx(dark && "dark")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div
                className={clsx(
                  "rounded-2xl p-6 h-fit",
                  dark ? "bg-[#e2f5ff]" : "bg-[rgba(226,244,255,0.9)]"
                )}
                aria-label="Customers card"
              >
                <p
                  className={clsx(
                    "text-sm font-semibold",
                    dark ? "text-black" : "text-gray-700"
                  )}
                >
                  Customers
                </p>
                <p className="flex items-center justify-between mt-4">
                  <span
                    className={clsx(
                      "text-3xl font-extrabold mt-3",
                      dark ? "text-black" : "text-gray-900"
                    )}
                  >
                    3,781
                  </span>
                  <span
                    className={clsx(
                      "text-sm mt-3 font-semibold",
                      dark ? "text-black" : "text-green-600"
                    )}
                  >
                    +11.01%
                  </span>
                </p>
              </div>

              <div
                className={clsx(
                  "rounded-2xl p-6 h-fit",
                  dark
                    ? "bg-[#282828] border-0"
                    : "bg-[#F7F9FB] border-gray-100"
                )}
                aria-label="Orders card"
              >
                <p
                  className={clsx(
                    "text-sm font-semibold",
                    dark ? "text-gray-400" : "text-gray-500"
                  )}
                >
                  Orders
                </p>
                <p className="flex items-center justify-between mt-4">
                  <span
                    className={clsx(
                      "text-3xl font-extrabold mt-3",
                      dark ? "text-white" : "text-gray-900"
                    )}
                  >
                    1,219
                  </span>
                  <span
                    className={clsx(
                      "text-xs mt-3",
                      dark ? "text-red-400" : "text-red-500"
                    )}
                  >
                    -0.03%
                  </span>
                </p>
              </div>

              <div
                className={clsx(
                  "rounded-2xl p-6 h-fit",
                  dark
                    ? "bg-[#282828] border-0"
                    : "bg-[#F7F9FB] border-gray-100"
                )}
                aria-label="Revenue card"
              >
                <p
                  className={clsx(
                    "text-sm font-semibold h-fit",
                    dark ? "text-white" : "text-gray-700"
                  )}
                >
                  Revenue
                </p>
                <p className="flex items-center justify-between mt-4">
                  <span
                    className={clsx(
                      "text-3xl font-extrabold mt-3",
                      dark ? "text-white" : "text-gray-900"
                    )}
                  >
                    $695
                  </span>
                  <span
                    className={clsx(
                      "text-xs mt-3 font-semibold",
                      dark ? "text-green-400" : "text-green-600"
                    )}
                  >
                    +15.03%
                  </span>
                </p>
              </div>

              <div
                className={clsx(
                  "rounded-2xl p-6 h-fit",
                  dark ? "bg-[#e2f5ff]" : "bg-[rgba(226,244,255,0.9)]"
                )}
                aria-label="Growth card"
              >
                <p
                  className={clsx(
                    "text-sm font-semibold",
                    dark ? "text-gray-200" : "text-gray-700"
                  )}
                >
                  Growth
                </p>
                <p className="flex items-center justify-between mt-4">
                  <span
                    className={clsx(
                      "text-3xl font-extrabold mt-3",
                      dark ? "text-black" : "text-gray-900"
                    )}
                  >
                    30.1%
                  </span>
                  <span
                    className={clsx(
                      "text-xs mt-3",
                      dark ? "text-emerald-400" : "text-green-600"
                    )}
                  >
                    +6.08%
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div
            className={clsx(
              "rounded-2xl p-6 border lg:col-span-1",
              dark ? "bg-[#282828] border-gray-800" : "bg-white border-gray-200"
            )}
            aria-label="Projections vs Actuals chart"
          >
            <p
              className={clsx(
                "text-sm font-medium mb-4",
                dark ? "text-gray-200" : "text-gray-800"
              )}
            >
              Projections vs Actuals
            </p>
            <div className="w-full">
              <Chart
                options={barOptions}
                series={barSeries}
                type="bar"
                height={320}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div
          className={clsx(
            "rounded-2xl border border-gray-100 p-4 lg:col-span-2",
            dark ? "bg-[#282828] border-gray-800" : "bg-white border-gray-200"
          )}
        >
          <p
            className={clsx(
              "text-sm font-medium mb-4",
              dark ? "text-white" : "text-gray-800"
            )}
          >
            Revenue
          </p>
          <div className="flex items-center gap-4 mb-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-black inline-block" />{" "}
              Current Week <span className="font-medium">$58,211</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-300 inline-block" />{" "}
              Previous Week <span className="font-medium">$68,768</span>
            </span>
          </div>
          <Chart
            options={lineOptions}
            series={lineSeries}
            type="line"
            height={300}
          />
        </div>
        <div
          className={clsx(
            "rounded-2xl p-6 border",
            dark ? "bg-[#282828] border-gray-800" : "bg-white border-gray-100"
          )}
        >
          <p
            className={clsx(
              "text-sm font-medium mb-4",
              dark ? "text-white" : "text-gray-800"
            )}
          >
            Revenue by Location
          </p>
          <div
            className={clsx(
              "space-y-3 text-sm",
              dark ? "text-gray-300" : "text-gray-600"
            )}
          >
            <img src={images.dashboard.revenueLocation} alt="revenueLocation" />
            <div className="flex items-center justify-between">
              <span>New York</span>
              <span className={clsx("font-medium", dark && "text-white")}>
                72K
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>San Francisco</span>
              <span className={clsx("font-medium", dark && "text-white")}>
                39K
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Sydney</span>
              <span className={clsx("font-medium", dark && "text-white")}>
                25K
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Singapore</span>
              <span className={clsx("font-medium", dark && "text-white")}>
                61K
              </span>
            </div>
          </div>
        </div>
        {/* <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-800 mb-4">Total Sales</p>
          <Chart
            options={donutOptions}
            series={donutSeries}
            type="donut"
            height={240}
          />
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-black"></span> Direct
              </span>
              <span>$300.56</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>{" "}
                Affiliate
              </span>
              <span>$135.18</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>{" "}
                Sponsored
              </span>
              <span>$154.02</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>{" "}
                E-mail
              </span>
              <span>$48.96</span>
            </div>
          </div>
        </div> */}
      </div>

      <div
        className={clsx(
          "rounded-2xl border border-gray-100 p-4",
          dark ? "bg-[#282828] border-gray-800" : "bg-white border-gray-200"
        )}
      >
        <p
          className={clsx(
            "text-sm font-medium mb-4",
            dark ? "text-white" : "text-gray-800"
          )}
        >
          Top Selling Products
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr
                className={clsx(
                  "border-b ",
                  dark ? "border-[#FFFFFF66]" : "border-gray-200"
                )}
              >
                <th
                  className={clsx(
                    "px-4 py-2 text-left text-xs font-medium uppercase tracking-wider",
                    dark ? "text-[#FFFFFF66]" : "text-gray-500"
                  )}
                >
                  Name
                </th>
                <th
                  className={clsx(
                    "px-4 py-2 text-left text-xs font-medium uppercase tracking-wider",
                    dark ? "text-[#FFFFFF66]" : "text-gray-500"
                  )}
                >
                  Price
                </th>
                <th
                  className={clsx(
                    "px-4 py-2 text-left text-xs font-medium uppercase tracking-wider",
                    dark ? "text-[#FFFFFF66]" : "text-gray-500"
                  )}
                >
                  Quantity
                </th>
                <th
                  className={clsx(
                    "px-4 py-2 text-left text-xs font-medium uppercase tracking-wider",
                    dark ? "text-[#FFFFFF66]" : "text-gray-500"
                  )}
                >
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="">
              {topSellingData.map((item) => (
                <tr key={item.id}>
                  <td
                    className={clsx(
                      "px-4 py-2 whitespace-nowrap text-sm font-medium",
                      dark ? "text-white" : "text-gray-800"
                    )}
                  >
                    {item.name}
                  </td>
                  <td
                    className={clsx(
                      "px-4 py-2 whitespace-nowrap text-sm",
                      dark ? "text-white" : "text-gray-700"
                    )}
                  >
                    {item.price}
                  </td>
                  <td
                    className={clsx(
                      "px-4 py-2 whitespace-nowrap text-sm",
                      dark ? "text-white" : "text-gray-700"
                    )}
                  >
                    {item.quantity}
                  </td>
                  <td
                    className={clsx(
                      "px-4 py-2 whitespace-nowrap text-sm",
                      dark ? "text-white" : "text-gray-700"
                    )}
                  >
                    {item.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HOC(Dashboard);
