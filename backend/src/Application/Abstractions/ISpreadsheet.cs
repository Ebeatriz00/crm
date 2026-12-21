namespace Application.Abstractions;

public interface ISpreadsheet
{
    IReadOnlyList<IReadOnlyList<string>> Read(Stream content);

    byte[] Create(IReadOnlyList<string> headers, IReadOnlyList<string> example);
}
