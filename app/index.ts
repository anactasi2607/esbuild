import { summ, multiply } from "./utils";

function main(): void {
  const result1 = summ(5, 3);
  const result2 = multiply(4, 7);

  console.log(result1, result2);

  document.addEventListener("DOMContentLoaded", async () => {
    const button = document.createElement("button");
    button.textContent = "Run Heavy Operation";
    button.onclick = async () => {
      const { heavyOperation } = await import("./utils");
      const result = await heavyOperation();
      alert(result);
    };

    document.body.appendChild(button);
  });
}

main();

export { main };
