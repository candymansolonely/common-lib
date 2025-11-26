export class ChangeColsMscTableUtils {
  static getCols(targetTable: string, viewCols: any[], source: any[],) {
    let flag = false;
    console.log(viewCols);

    let cols = viewCols.map(targetItem => {
      const foundItem = source.find(sourceItem => sourceItem.field === targetItem.field);
      if (foundItem) {
        targetItem.header = foundItem.header;
        return foundItem;
      }
      targetItem.field = '';
      flag = true;
      return null;
    }).filter(item => item !== null);
    let sourceCols = source.filter(item =>
      !viewCols.some(targetItem => targetItem.field === item.field)
    ).map(item => {
      return { field: item.field, header: item.header, fieldSort: item.fieldSort };
    });

    if (flag) {
      viewCols = ChangeColsMscTableUtils.saveLocal(targetTable, viewCols);
    }
    return [viewCols, sourceCols, cols];
  }
  static saveLocal(targetTable: string, targetCurrent: any[]) {
    let temp: any = [];
    let arr: any = targetCurrent.map(item => {
      if (item.field) {
        temp.push(item);
        return { field: item.field };
      }
      return null;
    }).filter(item => item !== null);
    localStorage.setItem(targetTable, JSON.stringify(arr));
    return temp;
  }
  static setViewCols(targetTable: string, colsDefault: any[]) {
    return JSON.parse(<string>localStorage.getItem(targetTable)) || [...colsDefault];
  }
  static initChangeCols(targetTable: string, viewCols: any[], source: any[], colsDefault: any[]) {
    viewCols = ChangeColsMscTableUtils.setViewCols(targetTable, colsDefault);
    return ChangeColsMscTableUtils.getCols(targetTable, viewCols, source);
  }
  static saveChangeColumn(targetTable: string, target: any[], source: any[]) {
    return ChangeColsMscTableUtils.getCols(targetTable, target, source);
  }
}
