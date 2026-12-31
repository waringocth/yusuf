import contact from './contact.json';

export const phone = contact.phone;
export const digits = '9' + phone.replace(/ /g, '');
export const telephone = 'tel:+' + digits;
export const whatsappUrl = 'https://wa.me/' + digits;
