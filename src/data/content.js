// Examples are unconfirmed and must be replaced with approved company information.
export const company = {
 name: 'AIMR Cleaning Services',
 address: 'Address awaiting confirmation', phone: 'Phone awaiting confirmation', email: 'Email awaiting confirmation',
 overview: 'AIMR Cleaning Services is a cleaning company. Further details are awaiting confirmation.',
 mission: 'Sample mission: support clean and welcoming spaces.', vision: 'Sample vision: help people care for the spaces they use.',
 values: 'Sample values: care and attention to detail.', whyChooseUs: 'Sample approach: discuss cleaning needs and agree on a scope of work.',
};
export const services = [
 {icon:'briefcase', title:'Interior cleaning', description:'Sample service: interior cleaning; availability is unconfirmed.'},
 {icon:'clipboard', title:'Floor care', description:'Sample service: floor cleaning; availability is unconfirmed.'},
 {icon:'messages', title:'Exterior cleaning', description:'Sample service: outdoor surface cleaning; availability is unconfirmed.'},
];
export const projects = [
 {title:'Sample interior cleaning', category:'Interior', description:'An illustrative scenario, not an actual project.', image:'images/cleaning2.jpg', alt:'Two workers cleaning doors', status:'Sample concept'},
 {title:'Sample floor care', category:'Floors', description:'An illustrative scenario, not an actual project.', image:'images/cleaning3.jpg', alt:'Worker operating a floor polisher in a hallway', status:'Sample concept'},
 {title:'Sample exterior cleaning', category:'Exterior', description:'An illustrative scenario, not an actual project.', image:'images/cleaning5.jpg', alt:'Worker pressure-washing pavement', status:'Sample concept'},
];
export const clients = [1,2,3,4,5,6].map(number => ({name:`Sample Client ${number}`, logo:'Logo placeholder'}));

