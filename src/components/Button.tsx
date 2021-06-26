import ButtonModel from "../model/ButtonModel";
//import { useState } from "react";
import "../styles/button.scss";

export function Button(buttonModel: ButtonModel) {
    // const [valorState, setValorState] = useState(0);
    // function increment() {
    //     // valor baseado em valor existente
    //     setValorState(valorState + 1);
    // }
    return (
        <button className="button" {...buttonModel} />

    );
}