import {html, render} from 'lit-html';
import {styleMap} from 'lit-html/directives/style-map.js';

export interface DataTableConfig {
  dataTableTitle: string;
  dataTableContainerSelector: string;
  columns: Set<DataTableColumns>;
  maxDisplayRows: number;
  debug: boolean;
}

interface DataTableColumns {
  header: string;
  type: 'number' | 'string'; //for the filter methods to know does filtering numbers alphanumerically automatically works
  //for decreasing and increasing order ?
}

interface Cell {}

//think of the best way to conditionaly render nodes
//conditionaly rendering classes based on the state
//need some kind of reactivity i think in this case
//in css we can do hover effect
//in css we can set a selected class for the selected cell and in the state we can store the coordinates
//we need event delegation of the pointer events get the cell from the target property
export class DataTable {
  private readonly dataTableContainer: HTMLElement | null = null;
  private readonly dataTableConfig: DataTableConfig;

  private readonly selectedCell: Cell | null = null;

  private readonly colNumber = 0;
  private readonly rowNumber = 0;
  public constructor(dataTableConfig: DataTableConfig) {
    this.dataTableConfig = dataTableConfig;
    this.dataTableContainer = document.querySelector(
      dataTableConfig.dataTableContainerSelector
    );
    if (!this.dataTableContainer) {
      console.error('cannot find dataTableContainer');
    }

    this.render();
  }

  public render() {
    const renderOutput = html`
      <div>
        ${this.dataTableConfig.debug ? this.renderDebug() : null}
        ${this.renderTable()}
      </div>
    `;
    render(renderOutput, this.dataTableContainer!);
  }

  public renderDebug() {
    const styles = {
      color: 'text-red-900',
      // backgroundColor: highlight ? myHighlightColor : myBackgroundColor,
    };
    const variable = 'hello world lit template renderDebug';
    return html`<div class="test bg-red-600">${variable}</div>`;
  }

  public renderTable() {
    const variable = 'hello world lit template renderTable';
    return html`<div>${variable}</div>`;
  }

  public selectCell() {}

  public selectRow() {}

  public renderCell() {}

  public renderRow() {}

  public renderCol() {}

  public renderpipo() {
    const how = `
asfdasdfsadfsdfasfdsadf
            sadfsdf
        `;
  }
}
