package InverterCode.MuseuHardware.controller;

import InverterCode.MuseuHardware.dto.InteracaoRequestDTO;
import InverterCode.MuseuHardware.dto.InteracaoResponseDTO;
import InverterCode.MuseuHardware.dto.ResumoAnalyticsDTO;
import InverterCode.MuseuHardware.service.InteracaoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controlador REST responsavel por expor os endpoints de coleta e consulta
 * de interacoes anonimas do Museu Interativo de Hardware.
 */
@RestController
@RequestMapping("/api/interacoes")
public class InteracaoController {

    private final InteracaoService interacaoService;

    public InteracaoController(InteracaoService interacaoService) {
        this.interacaoService = interacaoService;
    }

    /**
     * Registra uma nova interacao anonima do visitante.
     */
    @PostMapping
    public ResponseEntity<InteracaoResponseDTO> registrar(@Valid @RequestBody InteracaoRequestDTO requestDTO) {
        InteracaoResponseDTO criada = interacaoService.registrarInteracao(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(criada);
    }

    /**
     * Retorna todas as interacoes registradas.
     */
    @GetMapping
    public ResponseEntity<List<InteracaoResponseDTO>> listarTodas() {
        return ResponseEntity.ok(interacaoService.listarTodas());
    }

    /**
     * Retorna as interacoes de uma sessao especifica ordenadas por dataHora.
     */
    @GetMapping("/sessao/{sessaoId}")
    public ResponseEntity<List<InteracaoResponseDTO>> listarPorSessao(@PathVariable String sessaoId) {
        return ResponseEntity.ok(interacaoService.listarPorSessao(sessaoId));
    }

    /**
     * Retorna um resumo consolidado para Analytics agrupado por tipoEvento e telaOuFase.
     */
    @GetMapping("/resumo")
    public ResponseEntity<ResumoAnalyticsDTO> obterResumo() {
        return ResponseEntity.ok(interacaoService.gerarResumoAnalytics());
    }
}
