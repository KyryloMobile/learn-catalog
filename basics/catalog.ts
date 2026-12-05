type Resource = {
  id: number;
  title: string;
  minutes: number;
};
const resources: Resource[] = [
  { id: 1, title: "id45", minutes: 10 },
  { id: 2, title: "id2", minutes: 20 },
  { id: 3, title: "id3", minutes: 30 },
];
const upTo20 = selectResources(resources, 20);
console.log("Межа 20:", upTo20);
console.log("Кількість:", upTo20.length);

const upTo0 = selectResources(resources, 0);
console.log("Межа 0:", upTo0);
console.log("Кількість:", upTo0.length);
function selectResources(items: Resource[], limit: number): Resource[] {
  return items.filter((item) => item.minutes <= limit);
}
