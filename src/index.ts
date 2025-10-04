import { Button, ButtonConfig } from './buttonComponent.js';
import { DataTable, DataTableConfig } from './datatableComponent.js';

const buttonConfig: ButtonConfig = {
  buttonContainer: '#button-container',
  text: 'i am a custom button component click me',
  action: (event: MouseEvent) => {
    console.log('you just clicked an awsome custom button');
    console.log('mouse events in javascript', event);
    console.log(event.target);
  },
  colorClass: "blue"
};

// @ts-expect-error only one use
const button = new Button(buttonConfig)


const dataTableConfig: DataTableConfig = {
  dataTableTitle: 'lit html template dataTable',
  dataTableContainerSelector: '#dataTable-container',
  columns: new Set(),
  maxDisplayRows: 10,
  debug: true,
};

// @ts-expect-error only one use
const dataTable = new DataTable(dataTableConfig);