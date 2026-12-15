import Link from "next/link";
import { contribuicao } from "@/lib/dados";
import CopiarPix from "@/components/CopiarPix";

export const metadata = {
  title: "Contribua | Projeto Rosa do Deserto",
  description:
    "Como ajudar o Projeto Rosa do Deserto por Pix ou transferência bancária.",
};

export default function Contribua() {
  return (
    <>
      <section data-cena className="capa">
        <img className="fundo" src="/img/dunas.webp" alt="" />
        <div className="veu" />
        <div className="env">
          <p className="rotulo rev">Contribua</p>
          <h1 className="rev d1">
            Como <em>apoiar o projeto</em>
          </h1>
          <p className="texto rev d2">
            As contribuições são aplicadas em gravação, divulgação e
            deslocamento. Qualquer valor ajuda.
          </p>
        </div>
      </section>

      <section className="bloco">
        <div className="env">
          <div className="pix-bloco">
            <h2 className="titulo rev" style={{ maxWidth: "14ch" }}>
              Pix
            </h2>
            <p className="texto rev d1" style={{ marginTop: 18, maxWidth: "52ch" }}>
              É a forma mais simples e o dinheiro chega na hora. Leia o código
              com a câmera do aplicativo do banco, ou copie a chave e cole por
              lá.
            </p>

            <div className="cartao-pix rev d2">
              {contribuicao.qr && (
                <div className="pix-qr">
                  <img
                    src={contribuicao.qr}
                    alt="Código Pix do Projeto Rosa do Deserto"
                  />
                </div>
              )}

              <div className="pix-info">
                <span className="pix-rotulo">Chave Pix</span>
                <p className="pix-chave">{contribuicao.pix}</p>

                <div className="pix-acoes">
                  <CopiarPix
                    texto={contribuicao.pix}
                    rotulo="Copiar chave"
                    variante="cheio"
                  />
                  <CopiarPix
                    texto={contribuicao.copiaECola}
                    rotulo="Copiar código Pix"
                    variante="vazio"
                  />
                </div>

                {contribuicao.nomeTitular && (
                  <p className="pix-titular">
                    A conta está no nome de {contribuicao.nomeTitular}. É esse o
                    nome que o banco mostra na hora de confirmar.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="contrib-grade">
            <div>
              <h2 className="titulo rev" style={{ maxWidth: "16ch" }}>
                Transferência
              </h2>
              <p className="texto rev d1" style={{ marginTop: 18 }}>
                Para quem prefere fazer pelo banco, ou para empresas que
                precisam de comprovante.
              </p>

              <dl className="dados-banco rev d2">
                <div>
                  <dt>Titular</dt>
                  <dd>{contribuicao.nomeTitular}</dd>
                </div>
                <div>
                  <dt>Banco</dt>
                  <dd>{contribuicao.banco}</dd>
                </div>
                <div>
                  <dt>Agência</dt>
                  <dd>{contribuicao.agencia}</dd>
                </div>
                <div>
                  <dt>Conta</dt>
                  <dd>{contribuicao.conta}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="titulo rev" style={{ maxWidth: "16ch" }}>
                Patrocínio
              </h2>
              <p className="texto rev d1" style={{ marginTop: 18 }}>
                Empresas que quiserem apoiar o projeto podem ter a marca no site
                e no material das apresentações.
              </p>
              <div className="botoes rev d2" style={{ marginTop: 26 }}>
                <Link className="btn btn-vazio" href="/contato">
                  Falar sobre patrocínio
                </Link>
              </div>
            </div>
          </div>

          <div className="onde-vai rev">
            <h3>Para onde vai</h3>
            <p>
              Gravação e mixagem das músicas que ainda não saíram, divulgação na
              internet para a obra chegar em quem precisa ouvir, e o transporte
              adaptado que viabiliza os deslocamentos para as apresentações.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
