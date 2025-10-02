
import Navbar from "./components/Navbar";
import { Suspense } from "react";

import Footer from "./components/Footer";
import IssuesManagement from "./components/IssuesManagent";
import Loading from "./components/Loanding";

const fetchIssues = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

function App() {
  const fetchPromise = fetchIssues();

  return (
    <div>
      <Navbar></Navbar>

      <Suspense fallback={<Loading></Loading>}>
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>
     <Footer></Footer>
    </div>
  );
}

export default App;