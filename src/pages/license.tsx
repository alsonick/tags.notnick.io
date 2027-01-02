import { NoSupportedSizeScreenMessage } from '@/components/NoSupportedSizeScreenMessage';
import { MainWrapper } from '@/components/MainWrapper';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/Container';
import { GoBackLink } from '@/components/GoBackLink';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { Seo } from '@/components/Seo';
import { seo } from '@/lib/seo/seo';

// Keep in sync with the LICENSE file at the root of the repository (the copyright year is set dynamically below).
const LICENSE_PARAGRAPHS = [
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
  'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.',
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
];

export default function License() {
  return (
    <Container>
      <Seo seoTitle={seo.page.license.title} seoDescription={seo.page.license.description} path="/license" />
      <NoSupportedSizeScreenMessage />
      <Nav />
      <MainWrapper>
        <PageHeader
          title={seo.page.license.heading}
          description={`Copyright (c) ${new Date().getFullYear()} Nicholas Njoki`}
        />
        <div className="mt-8 mb-auto flex flex-col gap-4 leading-relaxed text-gray-700 dark:text-gray-300">
          {LICENSE_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-16">
          <GoBackLink />
        </div>
        <Footer />
      </MainWrapper>
    </Container>
  );
}
