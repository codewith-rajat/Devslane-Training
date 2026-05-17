import SadTracker from "./SadTracker";
import HappyTracker from "./HappyTracker";
import HappyIncrementor from "./HappyIncrementor";
import SadIncrementor from "./SadnessIncrementor";
import { useDispatch } from "react-redux";
import { clearButtonClicked } from "./actions";

function App() {
  const dispatch = useDispatch();
  function clear(){
    dispatch(clearButtonClicked);
  }
  return (
    <>
    <HappyTracker />
    <SadTracker />
    <HappyIncrementor />
    <SadIncrementor />
    <button className="bg-orange-700" onClick={clear}>clear</button>
    </>
  )
}

export default App
