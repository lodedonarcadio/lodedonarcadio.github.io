/* ====== DATOS DEL NEGOCIO: se cambian solo acá ====== */
const MARCA='Lo de Don Arcadio',
 WA='595981999116', // WhatsApp con código de país y sin signos
 WEB='https://lodedonarcadio.github.io/',         // dirección pública de la página de venta, para el botón de cada juego entregado
 PRECIO=150000, EXTRA=25000, // regalo y cada personaje adicional, en guaraníes
 PLANES=[['Regalo','Un juego con 2 personajes con foto y nombre, tus frases y un mensaje final. Incluye una ronda de cambios.','150.000','Precio de lanzamiento para los primeros 10 pedidos. Personaje extra: Gs. 25.000'],['Empresa o evento','Todo el equipo adentro, con tu marca y tus anécdotas. Para fin de año, aniversarios o lanzamientos.','1.500.000',''],['A medida','Un juego nuevo, pensado desde cero para tu idea.','5.000.000','']];
const gs=n=>'Gs. '+String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const wa=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
