namespace Application.Common;

public sealed class NotFoundException(string resource) : Exception($"{resource} was not found.");

public sealed class UnauthorizedException(string message) : Exception(message);

public sealed class ConflictException(string message) : Exception(message);
