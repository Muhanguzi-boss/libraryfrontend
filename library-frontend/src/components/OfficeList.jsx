import React, { useEffect, useState } from "react";
import axios from "axios";
import LibraryHeader from "./LibraryHeader";

function OfficeList() {
  const [offices, setOffices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8082/api/offices")
      .then((response) => setOffices(response.data))
      .catch(() => alert("Could not load offices"));
  }, []);

  async function deleteOffice(id) {
    try {
      await axios.delete(`http://localhost:8082/api/offices/${id}`);
      setOffices(offices.filter((office) => office.id !== id));
      alert("Office deleted successfully");
    } catch {
      alert("Office is not deleted");
    }
  }

  const searchText = search.trim().toLowerCase();
  const filteredOffices = offices.filter(
    (office) =>
      (office.name ?? "").toLowerCase().includes(searchText) ||
      (office.roomNumber ?? "").toLowerCase().includes(searchText),
  );

  return (
    <div>
      <LibraryHeader />
      <h2>ALL OFFICES</h2>
      <input
        type="text"
        placeholder="Search by office name or number"
        size="35"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table cellPadding="8" style={{ margin: "16px auto" }}>
        <thead>
          <tr>
            <th>Office Number</th>
            <th>Office Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredOffices.map((office) => (
            <tr key={office.id}>
              <td>{office.roomNumber}</td>
              <td>{office.name}</td>
              <td>
                <button onClick={() => deleteOffice(office.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OfficeList;
