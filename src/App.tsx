import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [time, setTime] = useState(new Date());
    const [showMilliseconds, setshowMilliseconds] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const date = new Date();
            setTime(date);
            document.title = `${date
                .toLocaleTimeString()
                .substring(0, time.toLocaleTimeString().length - 6)} ${date
                .toLocaleString()
                .split(" ")
                .pop()}`;
        }, 1);

        return () => clearInterval(interval);
    }, []);

    console.log(window.innerWidth / 8);

    return (
        <>
            <main className="content">
                <div className="clock-outer-div">
                    <p className="heading">Cool clock</p>
                    <div className="clock-div">
                        <p>
                            {time
                                .toLocaleTimeString()
                                .substring(
                                    0,
                                    time.toLocaleTimeString().length - 3
                                )}
                            {showMilliseconds && ":"}
                        </p>
                        {showMilliseconds && <p>{time.getMilliseconds()}</p>}
                        <p style={{ marginLeft: "1.5rem" }}>
                            {time.toLocaleString().split(" ").pop()}
                        </p>
                    </div>
                    <div className="button-wrapper">
                        <button
                            className="show-milliseconds-button"
                            onClick={() => {
                                setshowMilliseconds((p) => !p);
                            }}
                        >
                            Show milliseconds: {showMilliseconds ? "✅" : "❌"}
                        </button>
                    </div>
                </div>
                <div className="table">
                    <div className="table-legs">
                        <div className="table-leg-one" />
                        <div className="table-leg-two" />
                        <div className="table-legs-behind">
                            <div className="table-leg-three" />
                            <div className="table-leg-four" />
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default App;
