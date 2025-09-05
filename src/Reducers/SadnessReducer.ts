import type { AnyAction } from "redux";
import { type Moment } from "../store";
import { CLEAR_BUTTON_CLICKED, SAD_BUTTON_CLICKED } from "../actions";
import { produce } from "immer";

export type SadState = {
    sadMoments: Moment[];
}

export const initialSadState: SadState = {
    sadMoments: []
}

function SadnessReducer(currentState = initialSadState, action: AnyAction) {

    switch (action.type) {
        case SAD_BUTTON_CLICKED:
            return produce(currentState,(draft)=>{
                draft.sadMoments.push(action.payload);
            }) 
        case CLEAR_BUTTON_CLICKED:
            return {
                ...currentState,
                sadMoments: []
            }
        default:
            return currentState;
    }
}

export default SadnessReducer;
