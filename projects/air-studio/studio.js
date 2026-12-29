const models = [
  { name: 'Nike Air Max 95', short: 'Air Max 95', image: 'air-max-95-cutout.png', color: 'Blanc / bleu', price: 89000, material: 'Mesh et synthétique', description: 'Une silhouette sculptée et un amorti visible, pour un style qui traverse les générations.' },
  { name: 'Nike Air Max 93', short: 'Air Max 93', image: 'air-max-93-cutout.png', color: 'Blanc / turquoise', price: 82000, material: 'Cuir et textile', description: 'Des lignes contrastées et une semelle reconnaissable pour une allure sportive au quotidien.' }
];
const find = selector => document.querySelector(selector);
const money = value => new Intl.NumberFormat('fr-FR').format(value) + ' FCFA';
let selected = 0;
let size = null;
const cart = [];
const sizeDialog = find('#size-dialog');
const bagDialog = find('#bag-dialog');

function renderModel() {
  const model = models[selected];
  const title = find('#product-title');
  title.replaceChildren(document.createTextNode('Nike'), document.createElement('br'), document.createTextNode(model.short));
  find('#description').textContent = model.description;
  const oldImage = find('#hero-shoe');
  const image = document.createElement('img');
  image.id = 'hero-shoe';
  image.src = model.image;
  image.alt = model.name + ', ' + model.color;
  oldImage.replaceWith(image);
  find('#edition').textContent = String(selected + 1).padStart(2, '0') + ' / ' + String(models.length).padStart(2, '0');
  find('#detail-title').textContent = model.name;
  find('#specs').replaceChildren();
  for (const [label, value] of [['Coloris', model.color], ['Matière', model.material], ['Prix démo', money(model.price)]]) {
    const item = document.createElement('div');
    const term = document.createElement('dt');
    const definition = document.createElement('dd');
    term.textContent = label;
    definition.textContent = value;
    item.append(term, definition);
    find('#specs').append(item);
  }
  document.querySelectorAll('.model').forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
}

function selectModel(index) {
  selected = (index + models.length) % models.length;
  renderModel();
}

models.forEach((model, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'model';
  button.innerHTML = '<img src="' + model.image + '" alt=""><span><strong>' + model.name + '</strong><small>' + model.color + '</small></span><span class="price">' + money(model.price) + '</span>';
  button.addEventListener('click', () => selectModel(index));
  find('#models').append(button);
});

find('#prev').addEventListener('click', () => selectModel(selected - 1));
find('#next').addEventListener('click', () => selectModel(selected + 1));
find('#shop').addEventListener('click', () => {
  size = null;
  find('#size-model').textContent = models[selected].name + ' · ' + money(models[selected].price);
  find('#add').disabled = true;
  find('#sizes').replaceChildren();
  for (const value of [38, 39, 40, 41, 42, 43, 44, 45]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = value;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      size = value;
      find('#sizes').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      find('#add').disabled = false;
    });
    find('#sizes').append(button);
  }
  sizeDialog.showModal();
});

function renderCart() {
  const lines = find('#bag-lines');
  lines.replaceChildren();
  let total = 0;
  let count = 0;
  if (!cart.length) {
    const empty = document.createElement('p');
    empty.className = 'note';
    empty.textContent = 'Votre panier est vide.';
    lines.append(empty);
  }
  cart.forEach((line, index) => {
    const model = models[line.model];
    total += model.price * line.qty;
    count += line.qty;
    const row = document.createElement('div');
    row.className = 'bag-line';
    const label = document.createElement('span');
    label.textContent = model.short + ' · EU ' + line.size;
    const controls = document.createElement('div');
    controls.className = 'qty';
    for (const [symbol, change] of [['−', -1], ['+', 1]]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = symbol;
      button.setAttribute('aria-label', (change < 0 ? 'Retirer une paire de ' : 'Ajouter une paire de ') + model.short);
      button.addEventListener('click', () => {
        line.qty += change;
        if (line.qty <= 0) cart.splice(index, 1);
        find('#confirmation').textContent = '';
        renderCart();
      });
      if (change > 0) controls.append(document.createTextNode(String(line.qty)));
      controls.append(button);
    }
    row.append(label, controls);
    lines.append(row);
  });
  find('#bag-count').textContent = count;
  find('#total').textContent = money(total);
  find('#checkout').disabled = !count;
}

find('#add').addEventListener('click', () => {
  if (size === null) return;
  const line = cart.find(item => item.model === selected && item.size === size);
  if (line) line.qty++;
  else cart.push({ model: selected, size, qty: 1 });
  sizeDialog.close();
  find('#confirmation').textContent = 'Article ajouté au panier.';
  renderCart();
  bagDialog.showModal();
});
find('#open-bag').addEventListener('click', () => {
  find('#confirmation').textContent = '';
  renderCart();
  bagDialog.showModal();
});
find('#checkout').addEventListener('click', () => {
  find('#confirmation').textContent = 'Récapitulatif prêt. Cette boutique est une démonstration et aucun paiement n’est effectué.';
});
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => find('#' + button.dataset.close).close()));
renderModel();
renderCart();
