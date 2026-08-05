const WA_NUMBER = '6287818475075'; // format internasional tanpa +

export function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WA_NUMBER}?text=${encoded}`;
  window.open(url, '_blank');
}

export function formatProductMessage(product) {
  return `Halo Lumé! 💖\n\nAku mau order:\n• ${product.name}\n• Harga: Rp ${product.price.toLocaleString('id-ID')}\n\nBisa bantu prosesnya? Terima kasih! 🎀`;
}

export function formatCartMessage(items, total) {
  const list = items.map((i, idx) => `${idx + 1}. ${i.name} (x${i.qty}) - Rp ${(i.price * i.qty).toLocaleString('id-ID')}`).join('\n');
  return `Halo Lumé! 💖\n\nAku mau checkout pesananku:\n\n${list}\n\n💰 Total: Rp ${total.toLocaleString('id-ID')}\n\nBisa bantu prosesnya? Terima kasih! 🎀`;
}

export function formatCustomMessage(type, color, charm) {
  return `Halo Lumé! 💖\n\nAku mau order Custom Jewelry:\n• Jenis: ${type}\n• Warna manik: ${color}\n• Charm: ${charm}\n• Harga: Rp 45.000\n\nBisa bantu prosesnya? Terima kasih! 🎀`;
}