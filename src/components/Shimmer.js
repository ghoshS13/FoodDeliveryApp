import resList from "../utils/mockData";
const ShimmerCard = () => {
  {
    return (
      <div id="shim-card" className="w-70 h-65 px-2 m-4 border-none bg-white">
        <div
          id="shim-res-img"
          className="h-40 w-65 m-2 p-2 rounded-lg bg-gray-200 overflow-hidden"
        ></div>
        <div className="h-4 w-40 bg-gray-300 mx-2 mb-4"></div>
        <div className="h-2 bg-gray-300 mx-2 mb-2"></div>
      </div>
    );
  }
};

const Shimmer = () => {
  return (
    <div id="shimmer-container" className="flex flex-wrap justify-around">
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
      <ShimmerCard />
    </div>
  );
};

export default Shimmer;
