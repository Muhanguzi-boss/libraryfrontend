import React from "react";
import { Link } from "react-router";

function LibraryHeader() {
  return (
    <nav>
      <Link to="/main" style={{ paddingRight: "10px" }}>
        DASHBOARD
      </Link>
      <Link to="/" style={{ paddingRight: "10px" }}>
        LOGIN
      </Link>
      <Link to="/office" style={{ paddingRight: "10px" }}>
        OFFICE
      </Link>
      <Link to="/offices" style={{ paddingRight: "10px" }}>
        ALL OFFICES
      </Link>
    </nav>
  );
}

export default LibraryHeader;
