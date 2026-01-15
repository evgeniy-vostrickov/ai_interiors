import { TListAvailableItems } from '../manageItemsSettings/tManageItemsSettings';

export const handleFormData = <T extends TListAvailableItems>(data: { [key in string]: boolean }): Array<T> => {
    const listAvailableItems: Array<T> = [];
    for (const [itemId, isEnable] of Object.entries(data)) {
        const elementList = {
            id: itemId,
            state: isEnable,
        } as T;
        listAvailableItems.push(elementList);
    }
    return listAvailableItems;
};
