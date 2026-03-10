import { PacmanLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-284px)]">
      <PacmanLoader color={'yellow'} />
    </div>
  );
};

export default LoadingSpinner;
