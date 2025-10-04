/**
 * ButtonConfigJson should be
 * color css class ? how to css class here
 * action function
 * container selector
 */

export interface ButtonConfig {
    buttonContainer: string;
    text: string;
    action: (event: PointerEvent) => void;
    colorClass: string;
}

export class Button {
    constructor(buttonConfigJson: ButtonConfig) {
        const buttonContainer = document.querySelector(
            buttonConfigJson.buttonContainer,
        ) as HTMLElement;
        if (!buttonContainer) {
            console.error('could not find button container');
        }
        this.render(buttonContainer, buttonConfigJson);
        // this.attachEventListener(buttonContainer, buttonConfigJson);
    }

    public render(
        buttonContainer: HTMLElement,
        buttonConfigJson: ButtonConfig,
    ): void {
        const cssClassList = ['button-component'].join(' ');
        const button = document.createElement('button');
        button.className = cssClassList;
        //does setting a default like this work ?
        const textNode = document.createTextNode(
            buttonConfigJson.text ?? 'button to click',
        );
        //how would i make custom styles here without tailwind like i woudl have to set some css classes that are
        //already defined but yeah the utility clases from tailwind are quite nice for this
        //like i woudl just pasa a list of tailwind classes to update yeah i will isntall tailwind here
        button.appendChild(textNode);
        //create the classname array to add to the button element
        //create a dom fragment
        //append things
        //typescript global event handler and fucntion missmatch
        button.addEventListener('click', buttonConfigJson.action);
        buttonContainer.append(button);
    }

    //look into event delegation

    //add tailwind css to make some form of style definition on the front end part 
    //how could i best use this component for example on the html page could i pass it props ?
    //what about web components does that allow for props maybe instead of a json config i could add data 
    //attributes to the button container in the html that i can read and then do something based on those attributes
    //just need to see what would be the best DEVEX in this case  

    //why do i not see classes what would be the best way to conditionally pick classes 
    //best way to conditionally render classes 

    //conditionally render html nodes as well for example ?
    //and best way to render 


    //is there also a better IDE than this for Typescript 


    //public attachEventListener(, buttonConfigJson: ButtonConfig) {
    //javascraipt event listener delegation how does that work exactly
    //ok so the pattern is about using a single event listener on a parent rather than attaching event listeners
    //on every child element typically what nico did with his selectable list is not good
    //and what i would do in this function also is not good well in this case we don't have child elements and just one element so
    //it should be fine
    //}
}
