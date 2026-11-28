// Substituir somente pelos URLs reais correspondentes a cada preço.
// Sem URL, o visitante permanece na oferta, sem aviso técnico na página.
export const comercial = {
 basic:{name:'Plano Básico',price:10,guaranteeDays:7,checkoutUrl:'https://ggcheckout.app/checkout/v5/Zf2vMreiZZOclgC15wd41l'},
 premium:{name:'Plano Premium',price:29.90,guaranteeDays:15,checkoutUrl:'https://ggcheckout.app/checkout/v5/Ys6QoLcNqC2tQh7noWhKVw'},
 popup:{name:'Plano Premium',price:19.90,guaranteeDays:15,checkoutUrl:'https://ggcheckout.app/checkout/v5/iDZbAPr8zL2oFgvNAVbxSw'},
 currency:'BRL',format:'PDF',testimonialsEnabled:true
};
export const money=value=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(value);
