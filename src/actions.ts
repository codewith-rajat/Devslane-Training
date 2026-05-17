import type { Moment } from "./store";

export const HAPPY_BUTTON_CLICKED = "happpy button clciked";
export const SAD_BUTTON_CLICKED = "sad button clciked";
export const CLEAR_BUTTON_CLICKED = "clear button clicked";

type  ActionCreator<T> = (...args:any) => { type:string, payload: T };

export const happyButtonClicked: ActionCreator<Moment> = (intensity:number,when:Date)=>({
    type : HAPPY_BUTTON_CLICKED,
    payload : {intensity,when}
});

export const sadButtonClicked: ActionCreator<Moment> = (intensity:number,when:Date)=>({
    type: SAD_BUTTON_CLICKED,
    payload: {intensity,when}
});

export const clearButtonClicked = {
    type: CLEAR_BUTTON_CLICKED,
};