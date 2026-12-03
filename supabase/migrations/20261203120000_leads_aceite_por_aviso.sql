-- UP: desde 03/12 o formulário não tem caixa de aceite. O aviso dos Termos fica junto ao botão,
-- e enviar o formulário é concordar. Só muda a descrição das colunas; nada no esquema.

comment on column public.leads.termos_versao is 'Versão dos Termos vigente no envio (TERMOS_VERSAO em lib/config.ts).';
comment on column public.leads.aceite_em is 'Quando o formulário foi enviado com o aviso dos Termos (até 03/12: quando a caixa de aceite foi marcada).';

-- DOWN (rodar à mão no SQL Editor):
-- comment on column public.leads.termos_versao is 'Versão dos Termos aceita (TERMOS_VERSAO em lib/config.ts).';
-- comment on column public.leads.aceite_em is 'Quando a caixa de aceite foi marcada e o formulário enviado.';
