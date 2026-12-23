import { html, type Screen } from './util';

// Font Awesome Free's icons, CC BY 4.0: width, height, path
const icons = {
  money: [576, 512, 'M0 112.5L0 422.3c0 18 10.1 35 27 41.3c87 32.5 174 10.3 261-11.9c79.8-20.3 159.6-40.7 239.3-18.9c23 6.3 48.7-9.5 48.7-33.4l0-309.9c0-18-10.1-35-27-41.3C462 15.9 375 38.1 288 60.3C208.2 80.6 128.4 100.9 48.7 79.1C25.6 72.8 0 88.6 0 112.5zM288 352c-44.2 0-80-43-80-96s35.8-96 80-96s80 43 80 96s-35.8 96-80 96zM64 352c35.3 0 64 28.7 64 64l-64 0 0-64zm64-208c0 35.3-28.7 64-64 64l0-64 64 0zM512 304l0 64-64 0c0-35.3 28.7-64 64-64zM448 96l64 0 0 64c-35.3 0-64-28.7-64-64z'],
  tools: [512, 512, 'M78.6 5C69.1-2.4 55.6-1.5 47 7L7 47c-8.5 8.5-9.4 22-2.1 31.6l80 104c4.5 5.9 11.6 9.4 19 9.4l54.1 0 109 109c-14.7 29-10 65.4 14.3 89.6l112 112c12.5 12.5 32.8 12.5 45.3 0l64-64c12.5-12.5 12.5-32.8 0-45.3l-112-112c-24.2-24.2-60.6-29-89.6-14.3l-109-109 0-54.1c0-7.5-3.5-14.5-9.4-19L78.6 5zM19.9 396.1C7.2 408.8 0 426.1 0 444.1C0 481.6 30.4 512 67.9 512c18 0 35.3-7.2 48-19.9L233.7 374.3c-7.8-20.9-9-43.6-3.6-65.1l-61.7-61.7L19.9 396.1zM512 144c0-10.5-1.1-20.7-3.2-30.5c-2.4-11.2-16.1-14.1-24.2-6l-63.9 63.9c-3 3-7.1 4.7-11.3 4.7L352 176c-8.8 0-16-7.2-16-16l0-57.4c0-4.2 1.7-8.3 4.7-11.3l63.9-63.9c8.1-8.1 5.2-21.8-6-24.2C388.7 1.1 378.5 0 368 0C288.5 0 224 64.5 224 144l0 .8 85.3 85.3c36-9.1 75.8 .5 104 28.7L429 274.5c49-23 83-72.8 83-130.5zM56 432a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z'],
  key: [512, 512, 'M336 352c97.2 0 176-78.8 176-176S433.2 0 336 0S160 78.8 160 176c0 18.7 2.9 36.8 8.3 53.7L7 391c-4.5 4.5-7 10.6-7 17l0 80c0 13.3 10.7 24 24 24l80 0c13.3 0 24-10.7 24-24l0-40 40 0c13.3 0 24-10.7 24-24l0-40 40 0c6.4 0 12.5-2.5 17-7l33.3-33.3c16.9 5.4 35 8.3 53.7 8.3zM376 96a40 40 0 1 1 0 80 40 40 0 1 1 0-80z'],
  right: [320, 512, 'M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z'],
  down: [512, 512, 'M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z'],
} as const;
const icon = (name: keyof typeof icons) => {
  const [w, h, d] = icons[name];
  return `<svg viewBox="0 0 ${w} ${h}" fill="currentColor"><path d="${d}"/></svg>`;
};
const tabs = [
  ['money', 'Payments', '$14,450.00 / $22,600.00'],
  ['tools', 'Work Orders', '4 open'],
  ['key', 'Rentals', '15 / 55 rented'],
] as const;
const properties = [
  ['3 King Ct. New York, NY', 2, 2],
  ['123 Renting Ave. Boston, MA', 3, 3],
  ['4th St. Los Angeles, CA', 10, 50],
] as const;
const tenants = [
  ['Rebecca Anders', '$2,000.00', 'rebecca'],
  ['Jessica Torrez', '$1,800.00', 'jessica'],
  ['Jim Murphy', '$1,950.00', 'jim'],
] as const;

// The landlord's dashboard. It keeps still.
export const screen: Screen = (host) =>
  html(
    host,
    `<div class="rf-tabs">${tabs.map(([i, name, note]) => `<div class="${name === 'Rentals' ? 'on' : ''}">${icon(i)}<p>${name}</p><small>${note}</small></div>`).join('')}</div>
     <div class="rf-pills"><span>Create New Property</span><span>Configure Payment Schedule</span></div>
     ${properties.map(([name, n, of], i) => `<div class="rf-row">${icon(i === 2 ? 'down' : 'right')}<span>${name}</span><em>${n} / ${of} rented</em></div>`).join('')}
     <div class="rf-pills"><span>Add Unit</span><span class="red">Remove Property</span><span class="blue">Message Tenants</span></div>
     ${tenants
       .map(
         ([name, rent, photo], i) => `<div class="rf-unit"><div class="rf-rent"><b>${i + 1}</b><span>${rent}</span></div><i style="background-image:url(/screens/${photo}.avif)"></i><p>${name}</p>
         <div class="rf-pills"><span>Invite Tenants</span><span class="red">Remove Unit</span></div></div>`,
       )
       .join('')}`,
  );
