import comments from "../../../../data/comments.json";
export const prepareItems = (totalItemsExpect = 4) => {
  const items = [];

  let subListItem = [];

  for (let index = 0; index < comments.length; index++) {
    subListItem.push(comments[index]);

    if (subListItem.length == totalItemsExpect) {
      items.push(subListItem.map((item) => item));
      subListItem = [];
    }

    //si es el ultimo pushear lo que acumulo
    if (!comments[index + 1]) {
      items.push(subListItem.map((item) => item));
    }
  }
  const result = {
    totalComments: comments.length,
    result: items.filter((i) => i.length > 0),
  };

  return result;
};
