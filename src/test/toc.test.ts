import MdParser from '../MdParser'

describe('table of contents HTML validity', () => {
  it('does not wrap the table-of-contents div inside a <p> tag', () => {
    const parser = MdParser()
    const html = parser.render('[[toc]]\n\n# Heading One\n\n## Heading Two\n')
    expect(html).toContain('<div class="table-of-contents">')
    expect(html).not.toContain('<p><div class="table-of-contents">')
    expect(html).not.toContain('</div></p>')
  })
})
