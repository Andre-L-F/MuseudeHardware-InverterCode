package InverterCode.MuseuHardware.repository;

import InverterCode.MuseuHardware.model.InteracaoBase;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio JPA para persistencia e consulta de interacoes na tabela unica "interacoes".
 */
@Repository
public interface InteracaoRepository extends JpaRepository<InteracaoBase, Long> {

    /**
     * Busca todas as interacoes de uma sessao anonima em ordem cronologica.
     *
     * @param sessaoId identificador anonimo da sessao gerado pelo front-end.
     * @return lista ordenada por dataHora crescente.
     */
    List<InteracaoBase> findBySessaoIdOrderByDataHoraAsc(String sessaoId);
}
