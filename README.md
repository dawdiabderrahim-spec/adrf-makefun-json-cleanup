# ADRF Data Quality

Run `node main.ts` with Node 22.18+ to write the Make.fun program to
`/output/entry.txt`. For local use, pass an existing directory as the first
argument. Run `node test.cjs` to generate and execute the entry offline.

The program reads a valid JSON array from stdin. A Map retains the first
object per safe-integer id. Only those objects are sorted and written to
stdout. For n records and k distinct ids, indexing and sorting take expected
O(n + k log k) time and O(k) extra space beyond JSON input and output.
The whole input must fit in memory. Fields use standard JavaScript JSON
number precision.
