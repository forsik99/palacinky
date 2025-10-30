const supabaseUrl = "TVŮJ_PROJECT_URL";
const supabaseKey = "TVŮJ_ANON_KEY";
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

const form = document.getElementById('orderForm');
const ordersList = document.getElementById('ordersList');

async function loadOrders() {
  const { data, error } = await supabase.from('orders').select().order('created_at', { ascending: false });
  if (error) return console.error(error);

  ordersList.innerHTML = '';
  data.forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card';
    card.innerHTML = `
      <h3>🥞 ${order.name}</h3>
      <p>Příchuť: ${order.flavor}</p>
      <p>Počet: ${order.quantity}</p>
      <p>📞 ${order.phone}</p>
      <p>🕒 ${new Date(order.created_at).toLocaleString()}</p>
    `;
    ordersList.appendChild(card);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const flavor = document.getElementById('flavor').value;
  const quantity = parseInt(document.getElementById('quantity').value);
  const phone = document.getElementById('phone').value;

  const { error } = await supabase.from('orders').insert([{ name, flavor, quantity, phone }]);
  if (error) return console.error(error);

  try {
    await fetch('/api/send-sms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone,
        message: `Ahoj ${name}, tvoje ${quantity} palačinky ${flavor} jsou na cestě! 🥞`
      })
    });
  } catch (err) {
    console.error('Chyba při odesílání SMS:', err);
  }

  form.reset();
  loadOrders();
});

loadOrders();
