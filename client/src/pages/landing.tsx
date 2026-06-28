import { useNavigate } from "react-router-dom";

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="pt-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex justify-center">
            <img src={"./chess-board.png"} className="max-width-96" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Play chess online</h1>
            <div className="mt-4">
              <button
                onClick={() => navigate("/game")}
                className="px-8 py-4 text-2xl bg-green-500 hover:bg-green-700 text-white font-bold rounded"
              >
                Play
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
