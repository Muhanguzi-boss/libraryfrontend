import React, { useState } from "react";
import LibraryButton from "./LibraryButton";
import axios from "axios";

function Office() {
  async function saveOffice() {
    const response = await axios.post(
      "http://localhost:8082/api/offices/save",
      {
        name: officeName,
        roomNumber: officeNmbr,
      },
    );

    if (response.status == 201) {
      alert("Office saved successfully");
    } else {
      alert("Office is not saved");
    }
  }

  async function deleteOffice() {
    const deleteOfficeNmbr = officeNmbrToDelete.trim();
    if (!deleteOfficeNmbr) {
      alert("Enter an office number");
      return;
    }
    const response = await axios.delete(
      `http://localhost:8082/api/offices/room/${deleteOfficeNmbr}`,
    );

    if (response.status == 204) {
      alert("Office deleted successfully");
    } else {
      alert("office is not deleted");
    }
  }

  const [officeName, setOfficeName] = useState("");
  const [officeNmbr, setOfficeNmbr] = useState("");
  const [officeNmbrToDelete, setOfficeNmbrToDelete] = useState("");
  return (
    <>
      <div>
        <h2>SAVE OFFICE</h2>
        <label>OFFICE NAME: </label>
        <input
          type="text"
          onChange={(e) => setOfficeName(e.target.value)}
        />{" "}
        <br />
        <label>OFFICE NUMBER: </label>
        <input type="text" onChange={(e) => setOfficeNmbr(e.target.value)} />
        <LibraryButton buttonAction={saveOffice} buttonLabel="SAVE" />
      </div>

      <div>
        <h2>DELETE OFFICE</h2>
        <input
          type="text"
          placeholder="Office number"
          onChange={(e) => setOfficeNmbrToDelete(e.target.value)}
        />
        <LibraryButton buttonAction={deleteOffice} buttonLabel="DELETE" />
      </div>
    </>
  );
}

export default Office;
