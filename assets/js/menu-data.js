/* ===== Menu data. isSample:true shows a "sample menu" notice. Replace items with the real menu, then set isSample:false.
   price = UGX whole number. available:false greys an item out. image:'assets/img/x.jpg' is optional. ===== */
window.MENU = {
  isSample: true,
  categories: [
    { id: 'meals', name: 'Meals' }, { id: 'snacks', name: 'Snacks' },
    { id: 'coffee', name: 'Coffee' }, { id: 'drinks', name: 'Drinks' }
  ],
  items: [
    { id: 'm1', cat: 'meals', name: 'Grilled chicken', desc: 'Sample item. Served with a side.', price: 25000, available: true },
    { id: 'm2', cat: 'meals', name: 'Fish fillet', desc: 'Sample item. Served with a side.', price: 28000, available: true },
    { id: 'm3', cat: 'meals', name: 'Beef stew with rice', desc: 'Sample item.', price: 20000, available: true },
    { id: 's1', cat: 'snacks', name: 'Chips', desc: 'Sample item.', price: 8000, available: true },
    { id: 's2', cat: 'snacks', name: 'Samosas', desc: 'Sample item. Set of three.', price: 5000, available: false },
    { id: 'c1', cat: 'coffee', name: 'Black coffee', desc: 'Sample item.', price: 5000, available: true },
    { id: 'c2', cat: 'coffee', name: 'Milk coffee', desc: 'Sample item.', price: 7000, available: true },
    { id: 'd1', cat: 'drinks', name: 'Fresh juice', desc: 'Sample item. Fruit of the day.', price: 6000, available: true },
    { id: 'd2', cat: 'drinks', name: 'Soda', desc: 'Sample item.', price: 3000, available: true },
    { id: 'd3', cat: 'drinks', name: 'Bottled water', desc: 'Sample item.', price: 2000, available: true }
  ]
};
