export type ModalData = {
  isVisiable: boolean,
  type: ModalActionType,
  data: object | null
}

export const INIT_MODAL_DATA: ModalData = {
  isVisiable: false,
  type: 'create',
  data: null
}

export type ModalActionType = 'create' | 'update' | 'detail';
