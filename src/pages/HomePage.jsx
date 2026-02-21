import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      <Link to="/courses">courses</Link>
      <Link to="/about-us">About-Us</Link>
    </div>
  );
}

export default HomePage;
