import { Icon } from "@iconify-icon/react";
import clsx from "clsx";
import React, { useContext, useEffect, useMemo, useState } from "react";
import HOC from "../../components/layout/LoginLayout/HOC";
import { AuthContext } from "../../context/AuthContext";

const initialUsers = [
  {
    id: 1,
    order: "#CM9801",
    name: "Natali Craig",
    avatar: "https://i.pravatar.cc/64?img=1",
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
  },
  {
    id: 2,
    order: "#CM9802",
    name: "Kate Morrison",
    avatar: "https://i.pravatar.cc/64?img=2",
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
  },
  {
    id: 3,
    order: "#CM9803",
    name: "Drew Cano",
    avatar: "https://i.pravatar.cc/64?img=3",
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
  },
  {
    id: 4,
    order: "#CM9804",
    name: "Orlando Diggs",
    avatar: "https://i.pravatar.cc/64?img=4",
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
  },
  {
    id: 5,
    order: "#CM9805",
    name: "Andi Lane",
    avatar: "https://i.pravatar.cc/64?img=5",
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2023",
    status: "Rejected",
  },
  {
    id: 6,
    order: "#CM9806",
    name: "Ravindra Dev",
    avatar: "https://i.pravatar.cc/64?img=6",
    project: "Platform Revamp",
    address: "Market St. San Jose",
    date: "Mar 1, 2024",
    status: "In Progress",
  },
  {
    id: 7,
    order: "#CM9807",
    name: "Sophia Carter",
    avatar: "https://i.pravatar.cc/64?img=7",
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
  },
  {
    id: 8,
    order: "#CM9808",
    name: "Liam Bennett",
    avatar: "https://i.pravatar.cc/64?img=8",
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
  },
  {
    id: 9,
    order: "#CM9809",
    name: "Olivia Hayes",
    avatar: "https://i.pravatar.cc/64?img=9",
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
  },
  {
    id: 10,
    order: "#CM9810",
    name: "Noah Parker",
    avatar: "https://i.pravatar.cc/64?img=10",
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
  },
];

const STATUS_STYLES = {
  "In Progress": { dot: "bg-indigo-400", text: "text-indigo-300" },
  Complete: { dot: "bg-emerald-400", text: "text-emerald-300" },
  Pending: { dot: "bg-sky-400", text: "text-sky-300" },
  Approved: { dot: "bg-amber-400", text: "text-amber-300" },
  Rejected: { dot: "bg-gray-500", text: "text-gray-400" },
};

const ITEMS_PER_PAGE_OPTIONS = [5, 10, 20];

const Orders = () => {
  const [users] = useState(initialUsers);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortDir, setSortDir] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const { theme } = useContext(AuthContext);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 250);
    return () => clearTimeout(t);
  }, [query]);

  const processed = useMemo(() => {
    let data = [...users];
    if (statusFilter !== "All")
      data = data.filter((d) => d.status === statusFilter);
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase();
      data = data.filter(
        (d) =>
          d.name?.toLowerCase().includes(q) ||
          d.order?.toLowerCase().includes(q) ||
          d.address?.toLowerCase().includes(q) ||
          d.project?.toLowerCase().includes(q)
      );
    }
    if (sortDir) {
      data.sort((a, b) => {
        const na = a.name?.toLowerCase() ?? "";
        const nb = b.name?.toLowerCase() ?? "";
        if (na < nb) return sortDir === "asc" ? -1 : 1;
        if (na > nb) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
    }
    return data;
  }, [users, statusFilter, debouncedQuery, sortDir]);

  const totalItems = processed.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [itemsPerPage, totalPages, currentPage]);

  const pageStart = (currentPage - 1) * itemsPerPage;
  const pageData = processed.slice(pageStart, pageStart + itemsPerPage);

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    const visibleIds = pageData.map((r) => r.id);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      const allSelected = visibleIds.every((id) => next.has(id));
      if (allSelected) visibleIds.forEach((id) => next.delete(id));
      else visibleIds.forEach((id) => next.add(id));
      return next;
    });
  };

  const isAllSelected =
    pageData.length > 0 && pageData.every((r) => selectedIds.has(r.id));

  const nextPage = () => setCurrentPage((p) => Math.min(totalPages, p + 1));
  const prevPage = () => setCurrentPage((p) => Math.max(1, p - 1));
  const goPage = (n) => setCurrentPage(Math.min(Math.max(1, n), totalPages));
  const toggleSort = () =>
    setSortDir((s) => (s === null ? "asc" : s === "asc" ? "desc" : null));

  const dark = theme === "dark";

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen">
        <div className="max-w-[1200px] mx-auto">
          <div className="">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h2
                  className={`${
                    dark ? "text-white" : "text-gray-900"
                  } text-xl font-semibold`}
                >
                  Order List
                </h2>

              </div>
            </div>

            <div
              className={clsx(
                "flex flex-col md:flex-row items-center justify-between gap-4 mb-4 rounded-lg border ",
                dark
                  ? "text-gray-200 bg-[#272727] border-[#FFFFFF1A]"
                  : "text-gray-800 bg-[#f8f9fb] border-0"
              )}
            >
              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-2flex items-center gap-2"
                  aria-label="Add"
                >
                  <Icon icon="mdi:plus" />
                </button>
                <button
                  className="px-3 py-2 flex items-center gap-2"
                  aria-label="Filter"
                >
                  <Icon icon="mdi:filter-variant" />
                </button>
                <button
                  className="px-3 py-2 flex items-center gap-2"
                  aria-label="Sort"
                  onClick={toggleSort}
                  title={sortDir ? `Sort: ${sortDir}` : "No sort"}
                >
                  <Icon
                    icon={
                      sortDir === "asc"
                        ? "mdi:sort-ascending"
                        : sortDir === "desc"
                        ? "mdi:sort-descending"
                        : "mdi:sort"
                    }
                  />
                </button>
              </div>

              <div
                className={clsx(
                  "relative w-full md:w-[20%] m-2 text-sm border rounded-md",
                  dark
                    ? "text-gray-200 bg-[#272727] border-[#FFFFFF1A]"
                    : "text-gray-800 bg-[#f8f9fb] border-gray-200"
                )}
              >
                <Icon
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  icon="mdi:magnify"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by Order, Name, Project or Address"
                  className={clsx(
                    "w-full placeholder-gray-400 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500",
                    dark
                      ? "text-gray-200"
                      : "text-gray-800"
                  )}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border-collapse">
                <thead>
                  <tr
                    className={clsx(
                      "text-left text-sm border-b",
                      dark
                        ? "text-gray-400 border-[#FFFFFF1A]"
                        : "text-gray-500 border-gray-200"
                    )}
                  >
                    <th className="py-4 px-4">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleSelectAll}
                        aria-label="Select all visible"
                        className="w-4 h-4 accent-indigo-500"
                      />
                    </th>
                    <th
                      className={`${
                        dark ? "text-gray-400" : "text-gray-500"
                      } py-4 px-4`}
                    >
                      Order ID
                    </th>
                    <th
                      className={`${
                        dark ? "text-gray-400" : "text-gray-500"
                      } py-4 px-4`}
                    >
                      User
                    </th>
                    <th
                      className={`${
                        dark ? "text-gray-400" : "text-gray-500"
                      } py-4 px-4`}
                    >
                      Project
                    </th>
                    <th
                      className={`${
                        dark ? "text-gray-400" : "text-gray-500"
                      } py-4 px-4`}
                    >
                      Address
                    </th>
                    <th
                      className={`${
                        dark ? "text-gray-400" : "text-gray-500"
                      } py-4 px-4`}
                    >
                      Date
                    </th>
                    <th
                      className={`${
                        dark ? "text-gray-400" : "text-gray-500"
                      } py-4 px-4`}
                    >
                      Status
                    </th>
                    <th className="py-4 px-4" aria-hidden></th>
                  </tr>
                </thead>

                <tbody
                  className={clsx(
                    "divide-y divide-[#FFFFFF1A] text-xs font-semibold",
                    dark ? "divide-gray-800" : "divide-gray-200"
                  )}
                >
                  {pageData?.map((row) => {
                    const selected = selectedIds.has(row.id);
                    return (
                      <tr
                        key={row.id}
                        className={clsx(
                          selected
                            ? "bg-gray-100 text-black"
                            : "hover:bg-[#272727]",
                          dark
                            ? "text-gray-400 hover:bg-[#272727]"
                            : "text-gray-500 hover:bg-[#f8f9fb]"
                        )}
                      >
                        <td className="py-4 px-4 align-top">
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => toggleSelect(row.id)}
                            aria-label={`Select ${row.name}`}
                            className="w-4 h-4 accent-indigo-500"
                          />
                        </td>

                        <td className="py-4 px-4 align-top font-medium">
                          <span
                            className={`${
                              selected
                                ? "text-black"
                                : dark
                                ? "text-gray-200"
                                : "text-gray-900"
                            }`}
                          >
                            {row.order}
                          </span>
                        </td>

                        <td className="py-4 px-4 align-top">
                          <div className="flex items-center gap-3">
                            <img
                              src={row.avatar}
                              alt={`${row.name} avatar`}
                              className="w-9 h-9 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                            />
                            <div>
                              <div
                                className={`${
                                  selected
                                    ? "text-black"
                                    : dark
                                    ? "text-gray-200"
                                    : "text-gray-900"
                                } font-medium`}
                              >
                                {row.name}
                              </div>
                              <div
                                className={`${
                                  selected
                                    ? "text-black"
                                    : dark
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                } text-sm`}
                              >
                                Example role
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-4 align-top">
                          <span
                            className={`${
                              selected
                                ? "text-black"
                                : dark
                                ? "text-gray-200"
                                : "text-gray-900"
                            }`}
                          >
                            {row.project}
                          </span>
                        </td>

                        <td className="py-4 px-4 align-top">
                          <span
                            className={`${
                              selected
                                ? "text-black"
                                : dark
                                ? "text-gray-200"
                                : "text-gray-600"
                            }`}
                          >
                            {row.address}
                          </span>
                        </td>

                        <td className="py-4 px-4 align-top flex items-center gap-2">
                          <Icon icon="mdi:calendar" className="text-gray-400" />
                          <span
                            className={`${
                              selected
                                ? "text-black"
                                : dark
                                ? "text-gray-200"
                                : "text-gray-900"
                            }`}
                          >
                            {row.date}
                          </span>
                        </td>

                        <td className="py-4 px-4 align-top">
                          <div className="flex items-center gap-3">
                            <span
                              className={`inline-block w-2 h-2 rounded-full ${
                                STATUS_STYLES[row.status]?.dot || "bg-gray-500"
                              }`}
                              aria-hidden
                            />
                            <span
                              className={`${
                                selected
                                  ? "text-black"
                                  : dark
                                  ? "text-gray-200"
                                  : "text-gray-400"
                              } text-sm`}
                            >
                              {row.status}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-4 align-top text-right">
                          <button
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
                            aria-label={`Row actions for ${row.name}`}
                          >
                            <Icon icon="mdi:dots-vertical" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {pageData.length === 0 && (
                    <tr>
                      <td
                        colSpan={8}
                        className={`${
                          dark ? "text-gray-400" : "text-gray-500"
                        } py-8 text-center`}
                      >
                        No results.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6">
              <div
                className={`${
                  dark ? "text-gray-300" : "text-gray-700"
                } flex items-center gap-3 text-sm`}
              >
                <span>Show</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-200 rounded-lg px-2 py-1"
                >
                  {ITEMS_PER_PAGE_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <span>orders per page</span>
                <span className="ml-4">
                  <strong
                    className={`${dark ? "text-gray-200" : "text-gray-900"}`}
                  >
                    {Math.min(totalItems, pageStart + 1)}
                  </strong>{" "}
                  -{" "}
                  <strong
                    className={`${dark ? "text-gray-200" : "text-gray-900"}`}
                  >
                    {Math.min(totalItems, pageStart + pageData.length)}
                  </strong>{" "}
                  of{" "}
                  <strong
                    className={`${dark ? "text-gray-200" : "text-gray-900"}`}
                  >
                    {totalItems}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={prevPage}
                  className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                  aria-label="Previous page"
                >
                  <Icon icon="mdi:chevron-left" />
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const page = i + 1;
                    if (totalPages > 7) {
                      const left = Math.max(1, currentPage - 1);
                      const right = Math.min(totalPages, currentPage + 1);
                      if (
                        page === 1 ||
                        page === totalPages ||
                        (page >= left && page <= right)
                      ) {
                        return (
                          <button
                            key={page}
                            onClick={() => goPage(page)}
                            className={`w-8 h-8 rounded-full ${
                              page === currentPage
                                ? "bg-gray-700 text-white"
                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                            }`}
                            aria-current={
                              page === currentPage ? "page" : undefined
                            }
                          >
                            {page}
                          </button>
                        );
                      }
                      if (page === 2 && currentPage > 4) {
                        return (
                          <span
                            key="ellipsis-left"
                            className="w-8 h-8 flex items-center justify-center text-gray-500"
                          >
                            ...
                          </span>
                        );
                      }
                      if (
                        page === totalPages - 1 &&
                        currentPage < totalPages - 3
                      ) {
                        return (
                          <span
                            key="ellipsis-right"
                            className="w-8 h-8 flex items-center justify-center text-gray-500"
                          >
                            ...
                          </span>
                        );
                      }
                      return null;
                    }

                    return (
                      <button
                        key={page}
                        onClick={() => goPage(page)}
                        className={`w-8 h-8 rounded-full ${
                          page === currentPage
                            ? "bg-gray-700 text-white"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                        aria-current={page === currentPage ? "page" : undefined}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={nextPage}
                  className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                  aria-label="Next page"
                >
                  <Icon icon="mdi:chevron-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HOC(Orders);
