package InverterCode.MuseuHardware.exception;

import InverterCode.MuseuHardware.dto.ErroValidacaoDTO;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * Interceptador global de excecoes da API REST para retornar respostas JSON
 * claras e padronizadas em erros de validacao ou payload malformado.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErroValidacaoDTO> handleValidationErrors(MethodArgumentNotValidException ex) {
        Map<String, String> camposInvalidos = new LinkedHashMap<>();
        for (FieldError fieldError : ex.getBindingResult().getFieldErrors()) {
            camposInvalidos.putIfAbsent(fieldError.getField(), fieldError.getDefaultMessage());
        }

        ErroValidacaoDTO resposta = new ErroValidacaoDTO(
                LocalDateTime.now(),
                HttpStatus.BAD_REQUEST.value(),
                "Erro de validacao",
                "Um ou mais campos obrigatorios estao invalidos ou ausentes.",
                camposInvalidos
        );

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(resposta);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErroValidacaoDTO> handleUnreadableMessage(HttpMessageNotReadableException ex) {
        ErroValidacaoDTO resposta = new ErroValidacaoDTO(
                LocalDateTime.now(),
                HttpStatus.BAD_REQUEST.value(),
                "Requisicao malformada",
                "Nao foi possivel ler o JSON enviado. Verifique a sintaxe e os tipos dos campos.",
                Map.of()
        );

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(resposta);
    }
}
