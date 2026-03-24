import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { api } from "../api/Api";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const pagePerLimit = 5;

  const start = (page - 1) * pagePerLimit;

  const fetchfun = async () => {
    try {
      setLoading(true);
      const response = await api.get("/users");
      const data = response.data;
      setUsers(data);
      console.log(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    finally{
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchfun();
  }, []);

  console.log(users, "users");

  const filterUser = users.filter((user) => {
    return user.name.toLowerCase().includes(search.toLowerCase());
  });

  const paginatedUsers = filterUser.slice(start, start + pagePerLimit);

  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/" replace />;
  }

  return loading?<h1>Loading...</h1>: (
    <div>
      <h1>Dashboard</h1>
      <div className="p-4">
        <button
          className="px-4 py-1 bg-gray-300"
          style={{ color: "white", backgroundColor: "blue" }}
          onClick={() => navigate("/form-page")}
        >
          form data
        </button>
      </div>
      <div className="p-4">
        <input
          type="text"
          placeholder="search"
          className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                email
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                phone
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                address
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                website
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers && paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-default hover:bg-neutral-secondary-soft"
                >
                  <td className="px-6 py-4 font-medium">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{user.phone}</td>
                  <td className="px-6 py-4">{user.address.street}</td>
                  <td className="px-6 py-4">{user.website}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex gap-4 mt-4">
          <button
            className="px-4 py-1 bg-blue-300"
            style={{background:"blue"}}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>
{page * pagePerLimit >= filterUser.length ? (
          <button
            className="px-4 py-1 bg-gray-300"
            style={{background:"gray"}}
            disabled={true}
          >
            Next
          </button>
          ):(
          <button
            className="px-4 py-1 bg-gray-300"
            style={{background:"blue"}}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>)}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
