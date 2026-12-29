namespace Application.Common;

public sealed class NotFoundException(string resource) : Exception($"No se encontró {resource}.");

public sealed class UnauthorizedException(string message) : Exception(message);

public sealed class ConflictException(string message) : Exception(message);
