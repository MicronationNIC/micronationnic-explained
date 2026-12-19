export function deduplicateListItems(list: any[]) {
    let new_list: any[] = [];
    for (let item of list) {
        if (!new_list.includes(item)) new_list.push(item);
    }
    return new_list;
}

export function mergeLists(ignore_empty_strings: boolean, ...dicts: Record<any, any>[]) {
    let final: Record<any, any> = {}
    for (let dict of dicts) {
        for (let key of Object.keys(dict)) {
            if (!(key in final)) {
                if (!(ignore_empty_strings && dict[key] === '')) {
                    final[key] = dict[key];
                }
            }
        }
    }
    return final;
}

