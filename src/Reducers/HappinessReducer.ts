import type { AnyAction } from "redux";
import { type Moment } from "../store";
import { CLEAR_BUTTON_CLICKED, HAPPY_BUTTON_CLICKED } from "../actions";
import { produce } from "immer";

export type HappyState = {
    happyMoments: Moment[];
}

export const initialHapppyState: HappyState = {
    happyMoments: []
}

function HappinessReducer(currentState =  initialHapppyState, action: AnyAction){
    switch(action.type){
        case HAPPY_BUTTON_CLICKED:
            return produce(currentState,(draft)=>{
                draft.happyMoments.push(action.payload);
            })
        case CLEAR_BUTTON_CLICKED:
            return {
                ...currentState,
                happyMoments: []
            }
        default:
            return currentState;
    }
}

export default HappinessReducer;
