import styles from './SkeletonProdutos.module.css'

const cartoes = [1, 2, 3, 4, 5, 6]

export default function SkeletonProdutos() {
  return (
    <>
      <p role="status">Carregando produtos...</p>
      <div className="grade" aria-hidden="true">
        {cartoes.map(cartao => (
          <article className={styles.card} key={cartao}>
            <div className={styles.cabecalho}>
              <span className={styles.categoria} />
              <span className={styles.selo} />
            </div>
            <span className={styles.nome} />
            <span className={styles.descricao} />
            <span className={styles.descricaoCurta} />
            <span className={styles.preco} />
            <span className={styles.estoque} />
          </article>
        ))}
      </div>
    </>
  )
}
